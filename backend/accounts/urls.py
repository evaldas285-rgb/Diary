from django.urls import path

from . import views

urlpatterns = [
    path('auth/login/', views.LoginView.as_view(), name='login'),
    path('auth/profile/', views.ProfileView.as_view(), name='profile'),
    path('admin/classrooms/', views.ClassroomListCreateView.as_view(), name='classrooms'),
    path('admin/users/', views.UserCreateView.as_view(), name='user-list-create'),
    path('admin/users/<int:pk>/', views.UserDetailView.as_view(), name='user-detail'),
    path('admin/users/<int:pk>/assign-classroom/', views.assign_classroom, name='assign-classroom'),
    path('admin/assign-teacher-subject/', views.assign_teacher_subject, name='assign-teacher-subject'),
]
