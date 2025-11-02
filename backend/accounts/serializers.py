from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import Classroom, StudentProfile, TeacherProfile

User = get_user_model()


class ClassroomSerializer(serializers.ModelSerializer):
    homeroom_teacher_name = serializers.SerializerMethodField()

    class Meta:
        model = Classroom
        fields = ['id', 'title', 'grade_level', 'homeroom_teacher', 'homeroom_teacher_name']

    def get_homeroom_teacher_name(self, obj):
        return obj.homeroom_teacher.get_full_name() if obj.homeroom_teacher else None


class UserSerializer(serializers.ModelSerializer):
    classroom = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'role',
            'phone',
            'classroom',
        ]

    def get_classroom(self, obj):
        if hasattr(obj, 'student_profile') and obj.student_profile.classroom:
            return ClassroomSerializer(obj.student_profile.classroom).data
        return None


class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    classroom_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'role',
            'phone',
            'password',
            'classroom_id',
        ]

    def create(self, validated_data):
        classroom_id = validated_data.pop('classroom_id', None)
        password = validated_data.pop('password')
        role = validated_data.get('role')
        user = User(**validated_data)
        user.set_password(password)
        user.save()

        if role == User.Roles.STUDENT:
            classroom = Classroom.objects.filter(id=classroom_id).first()
            StudentProfile.objects.create(user=user, classroom=classroom)
        elif role == User.Roles.TEACHER:
            TeacherProfile.objects.create(user=user)

        return user
