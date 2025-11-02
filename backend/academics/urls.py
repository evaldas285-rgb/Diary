from django.urls import path

from . import views

urlpatterns = [
    path('teacher/assignments/', views.TeacherAssignmentView.as_view(), name='teacher-assignments'),
    path('teacher/lessons/', views.TeacherLessonView.as_view(), name='teacher-lessons'),
    path('teacher/grades/', views.GradeView.as_view(), name='teacher-grades'),
    path('teacher/attendance/', views.AttendanceView.as_view(), name='teacher-attendance'),
    path('teacher/homework/', views.HomeworkView.as_view(), name='teacher-homework'),
    path('teacher/notes/', views.StudentNoteView.as_view(), name='teacher-notes'),
    path('teacher/assessments/', views.AssessmentView.as_view(), name='teacher-assessments'),
    path('teacher/dashboard/', views.TeacherDashboardView.as_view(), name='teacher-dashboard'),
    path('teacher/timetable/', views.teacher_schedule, name='teacher-schedule'),
    path('teacher/students/', views.teacher_students, name='teacher-students'),
    path('student/dashboard/', views.StudentDashboardView.as_view(), name='student-dashboard'),
    path('student/grades/', views.student_grades, name='student-grades'),
    path('student/timetable/', views.student_schedule, name='student-schedule'),
    path('student/notes/', views.student_notes, name='student-notes'),
]
