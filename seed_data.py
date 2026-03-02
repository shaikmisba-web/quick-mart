from app import create_app, db
from models import User, Category, Product
from werkzeug.security import generate_password_hash

def seed_database():
    app = create_app()
    
    with app.app_context():
        db.drop_all()
        db.create_all()
        
        # Create categories
        categories = [
            Category(name='Groceries', description='Fresh vegetables, fruits, and staples'),
            Category(name='Dairy & Milk', description='Milk, cheese, yogurt, and dairy products'),
            Category(name='Bakery & Snacks', description='Bread, cakes, biscuits, and snacks'),
            Category(name='Beverages', description='Soft drinks, juices, tea, and coffee'),
            Category(name='Personal Care', description='Soaps, shampoos, and personal care items'),
            Category(name='Household Items', description='Cleaning supplies and household essentials'),
        ]
        
        db.session.add_all(categories)
        db.session.commit()
        
        # Create products
        products = [
            Product(name='Organic Tomatoes', description='Fresh organic tomatoes - 500g', price=49.99, category_id=1, stock=50, delivery_time='10 mins', rating=4.5),
            Product(name='Basmati Rice', description='Premium basmati rice - 1kg', price=129.99, category_id=1, stock=30, delivery_time='10 mins', rating=4.8),
            Product(name='Onions', description='Fresh onions - 1kg', price=39.99, category_id=1, stock=45, delivery_time='10 mins', rating=4.2),
            Product(name='Amul Milk', description='Fresh pasteurized milk - 500ml', price=24.99, category_id=2, stock=60, delivery_time='10 mins', rating=4.7),
            Product(name='Paneer', description='Fresh cottage cheese - 200g', price=99.99, category_id=2, stock=25, delivery_time='10 mins', rating=4.6),
            Product(name='Whole Wheat Bread', description='Fresh whole wheat bread', price=49.99, category_id=3, stock=40, delivery_time='10 mins', rating=4.5),
            Product(name='Orange Juice', description='Fresh orange juice - 1L', price=89.99, category_id=4, stock=28, delivery_time='10 mins', rating=4.6),
            Product(name='Shower Gel', description='Refreshing shower gel - 250ml', price=129.99, category_id=5, stock=22, delivery_time='10 mins', rating=4.5),
            Product(name='Dish Soap', description='Effective dish cleaning soap - 500ml', price=59.99, category_id=6, stock=45, delivery_time='10 mins', rating=4.6),
        ]
        
        db.session.add_all(products)
        db.session.commit()
        
        # Create sample users
        users = [
            User(username='john_doe', email='john@example.com', password=generate_password_hash('password123'), phone='9876543210'),
            User(username='jane_smith', email='jane@example.com', password=generate_password_hash('password123'), phone='9876543211'),
            User(username='admin', email='admin@example.com', password=generate_password_hash('admin123'), phone='9876543212'),
        ]
        
        db.session.add_all(users)
        db.session.commit()
        
        print('✅ Database seeded successfully!')
        print(f'Created {len(categories)} categories')
        print(f'Created {len(products)} products')
        print(f'Created {len(users)} users')

if __name__ == '__main__':
    seed_database()