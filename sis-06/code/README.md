# Event Seat Checker (code implementation)

Python 3, standard library only. The implementation is separated into input validation, capacity logic, and message formatting.

From the repository root:

```sh
cd sis-06/code
python3 app.py --capacity 12 --confirmed 3 --request 2
python3 app.py --capacity 12 --confirmed 11 --request 2
```

The checker is read-only: it evaluates fictional inputs and never stores attendees or reserves seats.

Run the shared code cases from the repository root:

```sh
python3 -m unittest discover -s sis-06/tests -p test_code.py -v
```
