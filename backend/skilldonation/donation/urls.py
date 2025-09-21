from django.urls import path,include
from .views import RegisterView, MeView, MyTokenObtainPairView,DonerView
from rest_framework_simplejwt.views import TokenRefreshView
from rest_framework.routers import DefaultRouter


urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('me/', MeView.as_view(), name='me'),
    path('doner/',DonerView.as_view(),name='doner'),

]