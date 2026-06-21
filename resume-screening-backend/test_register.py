import urllib.request
import urllib.error
import json

url = 'http://localhost:8000/api/v1/auth/register'
data = {
    'email': 'mouryatandasa@gmail.com',
    'password': 'Bunny@4314',
    'first_name': 'mourya',
    'last_name': 'tandasa',
    'role': 'candidate'
}
req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers={'Content-Type': 'application/json'})

try:
    with urllib.request.urlopen(req) as response:
        result = json.loads(response.read().decode('utf-8'))
        print(f"Success: {result}")
except urllib.error.HTTPError as e:
    error_message = e.read().decode('utf-8')
    print(f"HTTPError {e.code}: {error_message}")
except Exception as e:
    print(f"Error: {e}")
