from django.db import models #imports django database tools

class Expense(models.Model): #Creates a database table called Expense.Each object = one row in database.
    CATEGORY_CHOICES = [     #Defines dropdown options for category field.Left value=stored in database.right value=shown to user
        ('Food', 'Food'),
        ('Transport', 'Transport'),
        ('Bills', 'Bills'),
        ('Shopping', 'Shopping'),
        ('Other', 'Other'),
    ]

    title = models.CharField(max_length=100)  #stores expense title max length=100 characters
    amount = models.DecimalField(max_digits=10, decimal_places=2) #stores money value.max 10 digits,2after decimal
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES,default='other') #choices=restrict values.default=if not provided,use"other""
    date = models.DateField(auto_now_add=True) #automatically saves today's date when expense is created

    def __str__(self): #when viewed in admin panel,show title instead od object id.
        return self.title