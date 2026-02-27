from rest_framework.routers import DefaultRouter
from .views import ExpenseViewSet #/api/expenses/is connected to ExpenseViewSet

router = DefaultRouter() #automatically createa API routes(det,post,put,delete)
router.register(r'expenses', ExpenseViewSet)

urlpatterns = router.urls #register all routes
#http request from react first comes here