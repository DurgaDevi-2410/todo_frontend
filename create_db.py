import pymysql

try:
    connection = pymysql.connect(
        host='localhost',
        user='root',
        password='',
        charset='utf8mb4',
        cursorclass=pymysql.cursors.DictCursor
    )
    try:
        with connection.cursor() as cursor:
            cursor.execute("CREATE DATABASE IF NOT EXISTS todo_db")
            print("Database 'todo_db' created or already exists.")
    finally:
        connection.close()
except Exception as e:
    print(f"Error: {e}")
