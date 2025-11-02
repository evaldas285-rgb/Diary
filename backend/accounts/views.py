from django.contrib.auth import get_user_model
from django.db import transaction
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import Classroom, StudentProfile, TeacherProfile
from .permissions import IsAdministrator
from .serializers import ClassroomSerializer, UserCreateSerializer, UserSerializer

User = get_user_model()


class UserTokenSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['role'] = user.role
        token['full_name'] = user.get_full_name()
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = UserSerializer(self.user).data
        return data


class LoginView(TokenObtainPairView):
    permission_classes = [AllowAny]
    serializer_class = UserTokenSerializer


class ProfileView(generics.RetrieveAPIView):
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user


class ClassroomListCreateView(generics.ListCreateAPIView):
    queryset = Classroom.objects.all()
    serializer_class = ClassroomSerializer
    permission_classes = [IsAdministrator]


class UserCreateView(generics.ListCreateAPIView):
    queryset = User.objects.all()
    permission_classes = [IsAdministrator]

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return UserCreateSerializer
        return UserSerializer


class UserDetailView(generics.RetrieveUpdateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAdministrator]


@api_view(['POST'])
@permission_classes([IsAdministrator])
def assign_classroom(request, pk):
    try:
        student_profile = StudentProfile.objects.get(user_id=pk)
    except StudentProfile.DoesNotExist:
        return Response({'detail': 'Mokinys nerastas'}, status=status.HTTP_404_NOT_FOUND)

    classroom_id = request.data.get('classroom_id')
    if not classroom_id:
        return Response({'detail': 'Trūksta klasės ID'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        classroom = Classroom.objects.get(id=classroom_id)
    except Classroom.DoesNotExist:
        return Response({'detail': 'Klasė nerasta'}, status=status.HTTP_404_NOT_FOUND)

    student_profile.classroom = classroom
    student_profile.save()
    return Response({'detail': 'Klasė priskirta sėkmingai'})


@api_view(['POST'])
@permission_classes([IsAdministrator])
def assign_teacher_subject(request):
    from academics.models import Subject, TeacherAssignment

    teacher_id = request.data.get('teacher_id')
    subject_name = request.data.get('subject')
    classroom_id = request.data.get('classroom_id')

    if not all([teacher_id, subject_name, classroom_id]):
        return Response({'detail': 'Trūksta duomenų'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        teacher = User.objects.get(id=teacher_id, role=User.Roles.TEACHER)
    except User.DoesNotExist:
        return Response({'detail': 'Mokytojas nerastas'}, status=status.HTTP_404_NOT_FOUND)

    subject, _ = Subject.objects.get_or_create(name=subject_name)

    with transaction.atomic():
        assignment, created = TeacherAssignment.objects.get_or_create(
            teacher=teacher,
            subject=subject,
            classroom_id=classroom_id,
        )

    serializer = {
        'id': assignment.id,
        'mokytojas': teacher.get_full_name(),
        'dalykas': subject.name,
        'klase': assignment.classroom_id,
        'sukurta': created,
    }
    return Response(serializer, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)
