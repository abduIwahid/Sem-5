// Shared Memory - Reader
#include <iostream>
#include <sys/ipc.h>
#include <sys/shm.h>
using namespace std;

int main() {
    key_t key = ftok("shmfile", 65);
    if (key == -1) { perror("ftok"); return 1; }

    int shmid = shmget(key, 1024, 0666);
    if (shmid == -1) { perror("shmget"); return 1; }

    char *data = (char*) shmat(shmid, nullptr, 0);
    if (data == (char*) -1) { perror("shmat"); return 1; }

    cout << "Message received: " << data << endl;

    shmdt(data);
    shmctl(shmid, IPC_RMID, nullptr);
    return 0;
}
