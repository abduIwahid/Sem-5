// Shared Memory - Writer
#include <iostream>
#include <sys/ipc.h>
#include <sys/shm.h>
#include <cstring>
using namespace std;

int main() {
    key_t key = ftok("shmfile", 65);
    if (key == -1) { perror("ftok"); return 1; }

    int shmid = shmget(key, 1024, 0666 | IPC_CREAT);
    if (shmid == -1) { perror("shmget"); return 1; }

    char *data = (char*) shmat(shmid, nullptr, 0);
    if (data == (char*) -1) { perror("shmat"); return 1; }

    string message;
    cout << "Enter a message: ";
    getline(cin, message);

    strncpy(data, message.c_str(), 1023);
    data[1023] = '\0';

    cout << "Message saved in shared memory.\n";
    shmdt(data);
    return 0;
}
