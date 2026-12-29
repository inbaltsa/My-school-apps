import requests
import json
import os
from datetime import datetime, timedelta

MASHOV_ID = os.environ["MASHOV_ID"]
MASHOV_PASS = os.environ["MASHOV_PASS"]
MASHOV_SEMEL = os.environ["MASHOV_SEMEL"]

# התאמה בין שם פרטי במשו"ב לכיתה. השמות לא נשמרים בקוד (הקובץ הזה מתפרסם באתר),
# אלא בסוד MASHOV_KIDS ב-GitHub, בפורמט:  שם=כיתה, שם=כיתה, שם=כיתה   (למשל: דנה=6, נועה=4)
def load_kids_mapping():
    raw = os.environ.get("MASHOV_KIDS", "")
    mapping = {}
    for part in raw.replace("\n", ",").split(","):
        if "=" not in part:
            continue
        name, grade = part.split("=", 1)
        name, grade = name.strip(), grade.strip()
        if name and grade.isdigit():
            mapping[name] = int(grade)
    return mapping

KIDS_MAPPING = load_kids_mapping()

# ציונים: נאספים כאן בזמן הריצה ונשמרים רק ב-Firebase תחת family/grades (רק להורים).
# ⚠️ המאגר והיומן של GitHub Actions ציבוריים: אסור להדפיס ציונים, מקצועות או שמות מבחנים, ואסור לכתוב אותם לקובץ.
GRADES_BY_GRADE = {}   # { 4: [ {...}, ... ] } רק לבנות שמשיכת הציונים שלהן הצליחה

BASE_URL = "https://web.mashov.info/api"

def is_safe_ascii(s):
    try:
        if not isinstance(s, str): return False
        s.encode('latin-1')
        return True
    except:
        return False

def parse_date(date_str):
    """ המרת תאריך של משוב למשהו שאפשר להשוות """
    try:
        # הפורמט של משוב הוא בדרך כלל: 2026-01-13T00:00:00
        return datetime.fromisoformat(date_str)
    except:
        return datetime.now()

def update_homework():
    print("🚀 Starting Homework Update Process...")

    if not KIDS_MAPPING:
        print("❌ MASHOV_KIDS secret is missing or empty (expected: name=grade, name=grade)")
        return None
    
    # --- שלב 1: התחברות וקבלת נתונים ---
    dirty_session = requests.Session()
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Content-Type": "application/json"
    }
    
    try:
        init_resp = dirty_session.get(f"{BASE_URL}/login", headers=headers)
        initial_csrf = init_resp.cookies.get("csrf_token") or init_resp.headers.get("X-Csrf-Token")
        if initial_csrf: headers["X-Csrf-Token"] = initial_csrf
    except Exception as e:
        print(f"❌ Connection error: {e}")
        return None

    login_data = {"semel": MASHOV_SEMEL, "year": 2027, "username": MASHOV_ID, "password": MASHOV_PASS, "loginType": 1}
    
    login_resp = dirty_session.post(f"{BASE_URL}/login", json=login_data, headers=headers)
    if login_resp.status_code != 200:
        print(f"❌ Login failed: {login_resp.status_code}")
        return None

    print("✅ Login success! Extracting data...")

    # חילוץ טוקן עדכני
    fresh_csrf = login_resp.headers.get("X-Csrf-Token") or login_resp.cookies.get("csrf_token") or initial_csrf
    
    # חילוץ רשימת הילדים
    children = []
    try:
        login_json = login_resp.json()
        user_data = login_json.get('accessToken')
        if isinstance(user_data, dict):
            children = user_data.get('children', [])
        if not children:
            children = login_json.get('credential', {}).get('children', [])
    except:
        pass

    if not children:
        print("❌ Could not find children list.")
        return None

    print(f"✅ Found {len(children)} children. Switching to CLEAN session...")

    # --- שלב 2: סשן נקי ---
    clean_session = requests.Session()
    clean_session.headers.update(headers)
    
    if fresh_csrf and is_safe_ascii(fresh_csrf):
        clean_session.headers["X-Csrf-Token"] = fresh_csrf
        clean_session.cookies.set("csrf_token", fresh_csrf)

    for cookie in dirty_session.cookies:
        if is_safe_ascii(cookie.name) and is_safe_ascii(cookie.value):
            clean_session.cookies.set(cookie.name, cookie.value)

    # --- שלב 3: משיכת שיעורים וסינון ---
    all_tasks = []
    lookback_days = 30
    cutoff_date = datetime.now() - timedelta(days=lookback_days)
    cutoff_date = cutoff_date.replace(hour=0, minute=0, second=0, microsecond=0)

    for child in children:
        name = child['privateName']
        clean_name = name.strip()
        child_id = child.get('childGuid') or child.get('studentId')
        
        grade = None
        for mapped_name, mapped_grade in KIDS_MAPPING.items():
            if mapped_name in clean_name:
                grade = mapped_grade
                break
        
        if not grade:
            continue

        print(f"🔎 Fetching homework for grade {grade}...")
        try:
            hw_resp = clean_session.get(f"{BASE_URL}/students/{child_id}/homework")
            
            if hw_resp.status_code == 200:
                hw_list = hw_resp.json()
                print(f"   📥 Raw tasks found: {len(hw_list)}")
                
                count_added = 0 
                for hw in hw_list:
                    # 1. סינון לפי תאריך (רק מתאריך החיתוך והלאה)
                    task_date_str = hw.get('lessonDate')
                    if task_date_str:
                        task_date = parse_date(task_date_str)

                        if task_date < cutoff_date:
                            continue
                        
                    
                    # 2. המרה למבנה שלנו
                    task_content = hw.get('homework') or hw.get('message') or "ללא פירוט"
                    if not task_content: continue # דילוג על משימות ריקות
                    
                    # עיצוב התאריך לתצוגה יפה (DD/MM)
                    display_date = task_date.strftime("%d/%m") if task_date_str else ""

                    all_tasks.append({
                        "id": str(hw.get('lessonId') or hw.get('id')),
                        "grade": grade,
                        "subject": hw.get('subjectName', 'כללי'),
                        "task": task_content,
                        "date": display_date 
                    })
                    count_added += 1
                
                print(f"   ✨ Added {count_added} relevant tasks (future/today).")
                
            else:
                print(f"   ❌ Failed to fetch (Code {hw_resp.status_code})")
                return None
        except Exception as e:
            print(f"   ⚠️ Error processing child: {e}")
            return None

        # ציונים: תקלה כאן לא עוצרת את שיעורי הבית
        fetch_grades(clean_session, child_id, grade)

    return all_tasks

def fetch_grades(session, child_id, grade):
    try:
        resp = session.get(f"{BASE_URL}/students/{child_id}/grades")
        if resp.status_code != 200:
            print(f"   ⚠️ Grades: failed (code {resp.status_code})")
            return
        items = []
        for g in resp.json() or []:
            num, rng = g.get('grade'), (g.get('rangeGrade') or '').strip()
            if num is None and not rng:
                continue
            key = g.get('id') or g.get('gradingEventId')
            if key is None:
                continue
            date = (g.get('eventDate') or g.get('timestamp') or '')[:10]
            items.append({
                "key": str(key),
                "subject": (g.get('subjectName') or '').strip(),
                "event": (g.get('gradingEvent') or '').strip(),
                "type": (g.get('gradeType') or '').strip(),
                "grade": num,
                "range": rng,
                "date": date,
            })
        GRADES_BY_GRADE[grade] = items
        print(f"   📊 Grades: {len(items)} found")   # רק מספר, בלי הציונים עצמם
    except Exception as e:
        print(f"   ⚠️ Grades: error ({type(e).__name__})")


def save_grades_to_firebase():
    """שמירת הציונים ב-family/grades/{כיתה}/{מזהה}. רק ההורים יכולים לקרוא שם (לפי חוקי המסד)."""
    if not GRADES_BY_GRADE:
        print("📊 No grades to save")
        return
    cred_json = os.environ.get('FIREBASE_SERVICE_ACCOUNT', '')
    if not cred_json:
        print("::warning::FIREBASE_SERVICE_ACCOUNT secret is missing - grades were not saved")
        return
    try:
        import firebase_admin
        from firebase_admin import credentials, db
        firebase_admin.initialize_app(credentials.Certificate(json.loads(cred_json)), {
            'databaseURL': 'https://homework-barad-default-rtdb.europe-west1.firebasedatabase.app'
        })
        now = datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')
        for grade, items in GRADES_BY_GRADE.items():
            node = db.reference(f'family/grades/{grade}')
            old = node.get() or {}
            # תשובה ריקה כשכבר היו ציונים = כנראה תקלה זמנית. לא מוחקים.
            if not items and old:
                continue
            data = {}
            for it in items:
                k = it.pop('key')
                # first = מתי הציון הופיע אצלנו לראשונה (בשביל הסימון "חדש" בלוח)
                it['first'] = (old.get(k) or {}).get('first') or now
                data[k] = it
            node.set(data)
        db.reference('family/grades_meta').set({'at': now})
        print(f"💾 Grades saved for {len(GRADES_BY_GRADE)} kids")
    except Exception as e:
        print(f"::warning::Saving grades failed ({type(e).__name__})")


# הוסיפי את הפונקציה הזו מעל הבלוק של ה-if __name__ == "__main__":
def add_personal_tasks(tasks_list):
    today = datetime.now()
    # ב-Python, יום שישי הוא מספר 4 (0=שני, 4=שישי, 6=ראשון)
    if today.weekday() == 4:
        tasks_list.append({
            "id": f"custom-tree-{today.strftime('%Y%m%d')}", # מזהה ייחודי לפי תאריך
            "grade": 4,
            "subject": "משימה ביתית",
            "task": "🪴 להשקות את העץ במרפסת",
            "date": today.strftime("%d/%m")
        })
    return tasks_list

if __name__ == "__main__":
    tasks = update_homework()

    # אם המשיכה מהמשו"ב נכשלה (התחברות, רשת, או אחת הבנות) — לא נוגעים בקובץ הקיים,
    # כדי ששיעורי הבית לא ייעלמו מהאתר בגלל תקלה זמנית.
    if tasks is None:
        print("::warning::Mashov fetch failed - homework_data.js was left unchanged")
        raise SystemExit(0)
    
    # כאן אנחנו מוסיפים את המשימות האישיות שלך
    tasks = add_personal_tasks(tasks)

    # מיון המשימות לפי כיתה ואז לפי מקצוע
    tasks.sort(key=lambda x: (x['grade'], x['subject']))

    js_content = f"const homeworkData = {json.dumps(tasks, ensure_ascii=False, indent=4)};"
    with open("homework_data.js", "w", encoding="utf-8") as f:
        f.write(js_content)
    
    if tasks:
        print(f"\n💾 SUCCESS! Saved {len(tasks)} tasks to homework_data.js")
    else:
        print("\n📁 Done. No future tasks found (File updated to empty list).")

    save_grades_to_firebase()