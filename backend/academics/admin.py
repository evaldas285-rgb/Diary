from django.contrib import admin

from .models import (
    Assessment,
    AttendanceRecord,
    Grade,
    Homework,
    Lesson,
    Subject,
    TeacherAssignment,
    StudentNote,
)


@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    search_fields = ('name',)


@admin.register(TeacherAssignment)
class TeacherAssignmentAdmin(admin.ModelAdmin):
    list_display = ('teacher', 'subject', 'classroom')
    search_fields = ('teacher__first_name', 'teacher__last_name', 'subject__name', 'classroom__title')


@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ('assignment', 'date', 'start_time', 'topic')
    list_filter = ('assignment__subject', 'assignment__classroom')


@admin.register(Grade)
class GradeAdmin(admin.ModelAdmin):
    list_display = ('student', 'lesson', 'value', 'created_at')
    list_filter = ('lesson__assignment__subject',)


@admin.register(AttendanceRecord)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ('student', 'lesson', 'status')
    list_filter = ('status',)


@admin.register(Homework)
class HomeworkAdmin(admin.ModelAdmin):
    list_display = ('lesson', 'due_date')


@admin.register(StudentNote)
class StudentNoteAdmin(admin.ModelAdmin):
    list_display = ('student', 'teacher', 'note_type', 'created_at')
    list_filter = ('note_type',)


@admin.register(Assessment)
class AssessmentAdmin(admin.ModelAdmin):
    list_display = ('title', 'assignment', 'date')
