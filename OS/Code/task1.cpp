/*
 * Task 1 - Basic C++ Program
 * Course  : Operating Systems (5th Semester)
 * -----------------------------------------------
 * Topics Covered:
 *  - Variables, Data Types & Operators
 *  - Control Flow (if/else, switch, loops)
 *  - Functions
 *  - Arrays
 *  - Pointers (basic)
 */

#include <iostream>
#include <string>
#include <climits>   // INT_MAX, INT_MIN

using namespace std;

// ─────────────────────────────────────────────
//  Function Declarations
// ─────────────────────────────────────────────
void showDataTypes();
void controlFlowDemo();
void arrayDemo();
void pointerDemo();
int  factorial(int n);       // recursive function
int  sumArray(int arr[], int size);

// ─────────────────────────────────────────────
//  main()
// ─────────────────────────────────────────────
int main() {
    cout << "==========================================" << endl;
    cout << "   OS Course — Task 1: Basic C++ Demo     " << endl;
    cout << "==========================================" << endl;

    showDataTypes();
    controlFlowDemo();
    arrayDemo();
    pointerDemo();

    // Factorial using recursion
    int n = 5;
    cout << "\n--- Recursion ---" << endl;
    cout << "Factorial of " << n << " = " << factorial(n) << endl;

    cout << "\n==========================================\n" << endl;
    return 0;
}

// ─────────────────────────────────────────────
//  1. Data Types & Sizes
// ─────────────────────────────────────────────
void showDataTypes() {
    cout << "\n--- Data Types & Sizes ---" << endl;

    int    myInt    = 42;
    float  myFloat  = 3.14f;
    double myDouble = 2.718281828;
    char   myChar   = 'A';
    bool   myBool   = true;
    string myString = "Hello, OS!";

    cout << "int     : " << myInt    << "  (size: " << sizeof(myInt)    << " bytes)" << endl;
    cout << "float   : " << myFloat  << "  (size: " << sizeof(myFloat)  << " bytes)" << endl;
    cout << "double  : " << myDouble << "  (size: " << sizeof(myDouble) << " bytes)" << endl;
    cout << "char    : " << myChar   << "  (size: " << sizeof(myChar)   << " bytes)" << endl;
    cout << "bool    : " << myBool   << "  (size: " << sizeof(myBool)   << " bytes)" << endl;
    cout << "string  : " << myString << endl;

    cout << "\nINT range: " << INT_MIN << " to " << INT_MAX << endl;
}

// ─────────────────────────────────────────────
//  2. Control Flow
// ─────────────────────────────────────────────
void controlFlowDemo() {
    cout << "\n--- Control Flow ---" << endl;

    // if / else if / else
    int score = 75;
    if (score >= 90)
        cout << "Grade: A" << endl;
    else if (score >= 75)
        cout << "Grade: B  (score = " << score << ")" << endl;
    else if (score >= 60)
        cout << "Grade: C" << endl;
    else
        cout << "Grade: F" << endl;

    // switch
    int day = 3;
    cout << "Day " << day << " is: ";
    switch (day) {
        case 1: cout << "Monday"    << endl; break;
        case 2: cout << "Tuesday"   << endl; break;
        case 3: cout << "Wednesday" << endl; break;
        case 4: cout << "Thursday"  << endl; break;
        case 5: cout << "Friday"    << endl; break;
        default: cout << "Weekend"  << endl;
    }

    // for loop
    cout << "Squares (1-5): ";
    for (int i = 1; i <= 5; i++)
        cout << i * i << " ";
    cout << endl;

    // while loop
    int countdown = 3;
    cout << "Countdown: ";
    while (countdown > 0) {
        cout << countdown-- << " ";
    }
    cout << "Go!" << endl;

    // do-while loop
    int x = 1;
    cout << "Powers of 2: ";
    do {
        cout << x << " ";
        x *= 2;
    } while (x <= 16);
    cout << endl;
}

// ─────────────────────────────────────────────
//  3. Arrays
// ─────────────────────────────────────────────
void arrayDemo() {
    cout << "\n--- Arrays ---" << endl;

    int numbers[] = {10, 20, 30, 40, 50};
    int size = sizeof(numbers) / sizeof(numbers[0]);

    cout << "Array elements : ";
    for (int i = 0; i < size; i++)
        cout << numbers[i] << " ";
    cout << endl;

    cout << "Sum of elements: " << sumArray(numbers, size) << endl;

    // 2D array (3x3 matrix)
    int matrix[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };

    cout << "3x3 Matrix:" << endl;
    for (int r = 0; r < 3; r++) {
        cout << "  ";
        for (int c = 0; c < 3; c++)
            cout << matrix[r][c] << " ";
        cout << endl;
    }
}

// ─────────────────────────────────────────────
//  4. Pointers
// ─────────────────────────────────────────────
void pointerDemo() {
    cout << "\n--- Pointers ---" << endl;

    int value = 100;
    int* ptr  = &value;   // ptr holds address of value

    cout << "value          : " << value  << endl;
    cout << "address (&value): " << ptr   << endl;
    cout << "dereferenced    : " << *ptr  << endl;

    // Modify value through pointer
    *ptr = 200;
    cout << "After *ptr = 200, value = " << value << endl;

    // Pointer arithmetic with array
    int arr[] = {5, 10, 15, 20};
    int* aPtr = arr;

    cout << "Array via pointer: ";
    for (int i = 0; i < 4; i++)
        cout << *(aPtr + i) << " ";
    cout << endl;
}

// ─────────────────────────────────────────────
//  Helper Functions
// ─────────────────────────────────────────────
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int sumArray(int arr[], int size) {
    int total = 0;
    for (int i = 0; i < size; i++)
        total += arr[i];
    return total;
}
