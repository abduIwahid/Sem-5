// Assignment 3 - Shared Memory: writer stores the integer 25
#include <iostream>
#include <sys/ipc.h>
#include <sys/shm.h>
using namespace std;

int main() {
    key_t k = ftok("shmfile", 77);
    if (k == -1) { perror("ftok"); return 1; }

    int id = shmget(k, sizeof(int), 0666 | IPC_CREAT);
    if (id == -1) { perror("shmget"); return 1; }

    int *p = (int*) shmat(id, nullptr, 0);
    if (p == (int*) -1) { perror("shmat"); return 1; }

    *p = 25;
    cout << "Stored value: " << *p << endl;
    shmdt(p);
    return 0;
}
