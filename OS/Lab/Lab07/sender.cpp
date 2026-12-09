// Message Passing - Sender
#include <iostream>
#include <sys/ipc.h>
#include <sys/msg.h>
#include <cstring>
using namespace std;

struct Message {
    long type;
    char text[100];
};

int main() {
    key_t key = ftok("msgfile", 65);
    if (key == -1) { perror("ftok"); return 1; }

    int qid = msgget(key, 0666 | IPC_CREAT);
    if (qid == -1) { perror("msgget"); return 1; }

    Message msg;
    msg.type = 1;

    cout << "Enter a message: ";
    cin.getline(msg.text, sizeof(msg.text));

    if (msgsnd(qid, &msg, sizeof(msg.text), 0) == -1) {
        perror("msgsnd");
        return 1;
    }

    cout << "Message sent successfully.\n";
    return 0;
}
