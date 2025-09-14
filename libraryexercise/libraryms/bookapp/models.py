from django.db import models
from django.core.exceptions import ValidationError
from django.utils import timezone

class BookRecord(models.Model):
    title = models.CharField(max_length=255)
    author = models.CharField(max_length=255)
    isbn = models.CharField(max_length=13, unique=True)
    published_date = models.DateField()
    genre = models.CharField(max_length=100)
    date_added = models.DateTimeField(default=timezone.now)

    def clean(self):
        if not self.title or not self.title.strip():
            raise ValidationError("Title is required.")
        if not self.author or not self.author.strip():
            raise ValidationError("Author is required.")
        if not self.isbn or not self.isbn.strip():
            raise ValidationError("ISBN is required.")
        if not self.published_date:
            raise ValidationError("Published date is required.")
        if not self.genre or not self.genre.strip():
            raise ValidationError("Genre is required.")
        if len(self.isbn) != 13 or not self.isbn.isdigit():
            raise ValidationError("ISBN must be a 13-digit number.")

    def __str__(self):
        return f"{self.title} by {self.author}"