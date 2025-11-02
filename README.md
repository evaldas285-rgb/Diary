# Ateities Lyderių Gimnazija – elektroninis dienynas

Pilnai veikianti mokyklos valdymo sistema su Django (backend) ir React (frontend).

## Projekto struktūra

```
backend/   # Django REST API ir duomenų bazės schema
frontend/  # React naudotojo sąsaja
```

## Funkcionalumas

- 🧑‍💼 Administratorius kuria naudotojus, valdo klases ir mokytojų paskyrimus.
- 👩‍🏫 Mokytojai planuoja pamokas, suveda pažymius, žymi lankomumą, kuria namų darbus ir atsiskaitymus.
- 🧑‍🎓 Mokiniai mato savo tvarkaraštį, pažymius, namų darbus ir statistiką.
- 🔐 Prisijungimas per JWT, rolėmis paremti leidimai.
- 🎨 Minimalistinis, responsyvus dizainas su šoniniu meniu.

## Paleidimo instrukcija

### 1. Paruoškite aplinką

```
python3 -m venv venv
source venv/bin/activate
pip install -r backend/requirements.txt
```

### 2. Sukurkite `.env`

```
cp backend/.env.example backend/.env
```

Atnaujinkite duomenų bazės prisijungimus. Numatyta PostgreSQL duomenų bazė.

### 3. Migracijos ir testiniai duomenys

```
cd backend
python manage.py migrate
python manage.py seed_sample_data
```

Sukuriami naudotojai:

| Rolė | Vartotojas | Slaptažodis |
| --- | --- | --- |
| Administratorius | `admin` | `admin1234` |
| Mokytojas | `mokytojas` | `mokytojas123` |
| Mokinys | `mokinys` | `mokinys123` |

### 4. Paleiskite backend serverį

```
python manage.py runserver
```

### 5. Paleiskite frontend

Atskirtame terminale:

```
cd frontend
npm install
npm start
```

Programa pasiekiama per `http://localhost:3000`, backend – `http://localhost:8000`.

> Pastaba: jei dirbate už įmonės ar mokyklos užkardos, `pip install` gali nepavykti dėl blokavimo.
> Tokiu atveju įsidiekite priklausomybes rankiniu būdu arba naudokite aplinką su atvira prieiga prie `pypi.org`.

## API

- `POST /api/auth/login/` – prisijungimas (JWT).
- `GET /api/auth/profile/` – prisijungusio naudotojo profilis.
- `POST /api/admin/users/` – administratoriaus naudotojų kūrimas.
- `GET/POST /api/teacher/lessons/` – mokytojų pamokos.
- `GET/POST /api/teacher/grades/` – pažymiai.
- `GET /api/student/dashboard/` – mokinio suvestinė.
- … (visas sąrašas – `backend/academics/urls.py`, `backend/accounts/urls.py`).

## Technologijos

- Django 4.2 + Django REST Framework + SimpleJWT
- PostgreSQL
- React 18 + Material UI
- Axios REST kliento sąsajai

## Dizainas

- Minimalistinis baltos/pilkos/mėlynos tonų dizainas.
- Kairysis šoninis meniu visoms rolėms (prisitaiko mobilioje aplinkoje).
- Sistemos logotipas (`frontend/public/logo.svg`).
- Lietuviška sąsaja, pritaikyta kompiuteriui ir telefonui.

## Tolimesnis tobulinimas

- Integruoti tėvų paskyras ir pranešimų sistemą.
- Įgalinti kalendoriaus sinchronizaciją su išorinėmis paslaugomis.
- Pridėti automatinius testus ir CI/CD.
