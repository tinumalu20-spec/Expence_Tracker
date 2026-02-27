from rest_framework import viewsets  #modules needed imported
from .models import Expense
from .serializers import ExpenseSerializer

class ExpenseViewSet(viewsets.ModelViewSet):  #modelViewSet automatically handles grt,post,put,delete all crud operations
    queryset = Expense.objects.all().order_by('-date') #get all expenses.sort by date descending(newest). first) gets data from database
    serializer_class = ExpenseSerializer #tells django which serializer to use.converts to json and json response back to react
#http comes here after urls.py main processing happens here