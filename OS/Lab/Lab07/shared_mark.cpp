// Assignment 1 - Shared Memory: parent stores a student mark, child reads it
#include <iostream>
#include <unistd.h>
#include <sys/ipc.h>
#include <sys/shm.h>
#include <sys/wait.h>
using namespace std;

int main() {
    int id = shmget(IPC_PRIVATE, sizeof(int), IPC_CREAT | 0600);
    if (id == -1) { perror("shmget"); return 1; }

    int *mark = (int*) shmat(id, nullptr, 0);
    if (mark == (int*) -1) { perror("shmat"); return 1; }

    *mark = 85; // parent writes before creating child

    pid_t pid = fork();
    if (pid == 0) {
        cout << "Child reads student mark: " << *mark << endl;
        shmdt(mark);
    } else if (pid > 0) {
        cout << "Parent stored student mark: " << *mark << endl;
        wait(nullptr);
        shmdt(mark);
        shmctl(id, IPC_RMID, nullptr);
    } else {
        perror("fork");
        return 1;
    }
    return 0;
}
