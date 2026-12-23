
from django.shortcuts import render

blogs = [
    {
        'id': 1,
        'title': 'The Power of Technology',
        'author': 'Rahul Sharma',
        'category': 'Technology',
        'date': '20 December 2026',
        'image': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        'content': 'Technology has changed our lives in many ways. It helps people communicate, learn new skills and complete their work faster. Modern technology makes our daily life easier and more productive.'
    },
    {
        'id': 2,
        'title': 'Exploring Beautiful Nature',
        'author': 'Priya Das',
        'category': 'Travel',
        'date': '19 December 2026',
        'image': 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800',
        'content': 'Nature is full of beautiful places, mountains, rivers and forests. Exploring nature helps us relax and understand the importance of protecting our environment.'
    },
    {
        'id': 3,
        'title': 'The Art of Photography',
        'author': 'Amit Kumar',
        'category': 'Photography',
        'date': '18 December 2026',
        'image': 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800',
        'content': 'Photography is the art of capturing special moments. A good photograph tells a story through light, colors and creativity.'
    },
    {
        'id': 4,
        'title': 'Healthy Lifestyle Tips',
        'author': 'Neha Singh',
        'category': 'Lifestyle',
        'date': '17 December 2026',
        'image': 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800',
        'content': 'A healthy lifestyle includes balanced food, regular exercise, proper sleep and positive thinking. Small healthy habits can improve our everyday life.'
    },
    {
        'id': 5,
        'title': 'Future of Artificial Intelligence',
        'author': 'Arjun Patel',
        'category': 'Technology',
        'date': '16 December 2026',
        'image': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
        'content': 'Artificial Intelligence is transforming many industries. It helps computers understand information, solve problems and perform useful tasks.'
    },
    {
        'id': 6,
        'title': 'Learning Programming for Beginners',
        'author': 'Sneha Roy',
        'category': 'Education',
        'date': '15 December 2026',
        'image': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
        'content': 'Programming is an important skill in the modern world. Beginners can start by learning Python, understanding basic concepts and practising small projects.'
    }
]


def home(request):
    latest_blogs = blogs[:3]
    return render(request, 'blogs/home.html', {'blogs': latest_blogs})


def blog_list(request):
    return render(request, 'blogs/blogs.html', {'blogs': blogs})


def blog_detail(request, id):
    selected_blog = None

    for blog in blogs:
        if blog['id'] == id:
            selected_blog = blog
            break

    if selected_blog is None:
        return render(request, 'blogs/blog_not_found.html')

    return render(request, 'blogs/blog_detail.html', {'blog': selected_blog})
