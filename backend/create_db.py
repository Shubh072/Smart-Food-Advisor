import pymysql
import sys

try:
    connection = pymysql.connect(host='localhost', user='root', password='2005')
    cursor = connection.cursor()
    cursor.execute("CREATE DATABASE IF NOT EXISTS smartfood;")
    print("Database 'smartfood' created successfully!")
except Exception as e:
    print(f"Error creating database: {e}")
    sys.exit(1)
