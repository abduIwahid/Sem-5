// Message Passing - Receiver
#include <iostream>
#include <sys/ipc.h>
#include <sys/msg.h>
using namespace std;

struct Message {
    long type;
    char text[100];
};

int main() {
    key_t key = ftok("msgfile", 65);
    if (key == -1) { perror("ftok"); return 1; }

    int qid = msgget(key, 0666);
    if (qid == -1) { perror("msgget"); return 1; }

    Message msg;
    if (msgrcv(qid, &msg, sizeof(msg.text), 1, 0) == -1) {
        perror("msgrcv");
        return 1;
    }

    cout << "Message received: " << msg.text << endl;

    if (msgctl(qid, IPC_RMID, nullptr) == -1) {
        perror("msgctl");
        return 1;
    }
    return 0;
}
