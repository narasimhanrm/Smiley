from django.shortcuts import redirect


def home(request):
    """Redirect root requests to the static smiley page."""
    return redirect('/static/smiley.html')
