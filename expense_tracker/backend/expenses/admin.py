from django.contrib import admin
from .models import Expense

admin.site.register(Expense) #shows model(expense)inside django admin panel.register()->connects model to admin
# Register your models here.
