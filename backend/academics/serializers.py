from django.contrib.auth import get_user_model
from rest_framework import serializers

from accounts.serializers import ClassroomSerializer, UserSerializer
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

User = get_user_model()


class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = ['id', 'name']


class TeacherAssignmentSerializer(serializers.ModelSerializer):
    subject = SubjectSerializer(read_only=True)
    classroom = ClassroomSerializer(read_only=True)

    class Meta:
        model = TeacherAssignment
        fields = ['id', 'subject', 'classroom']


class LessonSerializer(serializers.ModelSerializer):
    subject = serializers.SerializerMethodField()
    classroom = serializers.SerializerMethodField()

    class Meta:
        model = Lesson
        fields = [
            'id',
            'assignment',
            'subject',
            'classroom',
            'date',
            'start_time',
            'end_time',
            'topic',
            'homework',
            'notes',
        ]

    def get_subject(self, obj):
        return obj.assignment.subject.name

    def get_classroom(self, obj):
        return str(obj.assignment.classroom)


class LessonCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = ['id', 'assignment', 'date', 'start_time', 'end_time', 'topic', 'homework', 'notes']

    def validate(self, attrs):
        request = self.context['request']
        assignment = attrs.get('assignment')
        if assignment.teacher != request.user:
            raise serializers.ValidationError('Galite kurti pamokas tik savo paskyrimuose.')
        return attrs


class GradeSerializer(serializers.ModelSerializer):
    student = UserSerializer(read_only=True)
    lesson = LessonSerializer(read_only=True)

    class Meta:
        model = Grade
        fields = ['id', 'lesson', 'student', 'value', 'comment', 'created_at']
        read_only_fields = ['lesson', 'student', 'created_at']


class GradeCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Grade
        fields = ['lesson', 'student', 'value', 'comment']

    def validate(self, attrs):
        request = self.context['request']
        lesson = attrs['lesson']
        if lesson.assignment.teacher != request.user:
            raise serializers.ValidationError('Neturite teisių šiai pamokai.')
        if attrs['student'].role != User.Roles.STUDENT:
            raise serializers.ValidationError('Pažymiai gali būti įvedami tik mokiniams.')
        return attrs


class AttendanceRecordSerializer(serializers.ModelSerializer):
    student = UserSerializer(read_only=True)
    lesson = LessonSerializer(read_only=True)

    class Meta:
        model = AttendanceRecord
        fields = ['id', 'lesson', 'student', 'status', 'comment']
        read_only_fields = ['lesson', 'student']


class AttendanceRecordCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttendanceRecord
        fields = ['lesson', 'student', 'status', 'comment']

    def validate(self, attrs):
        request = self.context['request']
        lesson = attrs['lesson']
        if lesson.assignment.teacher != request.user:
            raise serializers.ValidationError('Neturite teisių šiai pamokai.')
        if attrs['student'].role != User.Roles.STUDENT:
            raise serializers.ValidationError('Lankomumas galioja tik mokiniams.')
        return attrs


class HomeworkSerializer(serializers.ModelSerializer):
    lesson = LessonSerializer(read_only=True)

    class Meta:
        model = Homework
        fields = ['id', 'lesson', 'description', 'due_date']


class HomeworkCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Homework
        fields = ['lesson', 'description', 'due_date']

    def validate(self, attrs):
        request = self.context['request']
        lesson = attrs['lesson']
        if lesson.assignment.teacher != request.user:
            raise serializers.ValidationError('Neturite teisių šiai pamokai.')
        return attrs


class StudentNoteSerializer(serializers.ModelSerializer):
    student = UserSerializer(read_only=True)
    teacher = UserSerializer(read_only=True)

    class Meta:
        model = StudentNote
        fields = ['id', 'teacher', 'student', 'note_type', 'text', 'created_at']


class StudentNoteCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentNote
        fields = ['student', 'note_type', 'text']

    def validate_student(self, value):
        if value.role != User.Roles.STUDENT:
            raise serializers.ValidationError('Pasirinktas naudotojas nėra mokinys.')
        return value

    def create(self, validated_data):
        validated_data['teacher'] = self.context['request'].user
        return super().create(validated_data)


class AssessmentSerializer(serializers.ModelSerializer):
    assignment = TeacherAssignmentSerializer(read_only=True)

    class Meta:
        model = Assessment
        fields = ['id', 'assignment', 'title', 'description', 'date']


class AssessmentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Assessment
        fields = ['assignment', 'title', 'description', 'date']

    def validate(self, attrs):
        request = self.context['request']
        assignment = attrs['assignment']
        if assignment.teacher != request.user:
            raise serializers.ValidationError('Neturite teisių šiam paskyrimui.')
        return attrs


class StudentDashboardSerializer(serializers.Serializer):
    user = UserSerializer()
    today_lessons = LessonSerializer(many=True)
    recent_grades = GradeSerializer(many=True)
    upcoming_homework = HomeworkSerializer(many=True)
    upcoming_assessments = AssessmentSerializer(many=True)
    attendance_summary = serializers.DictField(child=serializers.IntegerField())


class TeacherDashboardSerializer(serializers.Serializer):
    user = UserSerializer()
    next_lessons = LessonSerializer(many=True)
    pending_homework = HomeworkSerializer(many=True)
    upcoming_assessments = AssessmentSerializer(many=True)
    notes = StudentNoteSerializer(many=True)
