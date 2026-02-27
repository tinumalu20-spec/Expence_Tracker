from rest_framework import serializers
from .models import Expense

class ExpenseSerializer(serializers.ModelSerializer): #create serializer for expense model
    class Meta:            #meta class tells which model to use.include all fields
        model = Expense
        fields = '__all__'