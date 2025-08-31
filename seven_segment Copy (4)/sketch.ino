#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#include <stdbool.h>

const int segments[7] = {2, 3, 4, 5, 6, 7, 8};
const int digit1 = 10;
const int digit2 = 11;

const byte digits[10][7] =
{
  {LOW, LOW, LOW, LOW, LOW, LOW, HIGH},
  {HIGH, LOW, LOW, HIGH, HIGH, HIGH, HIGH},
  {LOW, LOW, HIGH, LOW, LOW, HIGH, LOW},
  {LOW, LOW, LOW, LOW, HIGH, HIGH, LOW},
  {HIGH, LOW, LOW, HIGH, HIGH, LOW, LOW},
  {LOW, HIGH, LOW, LOW, HIGH, LOW, LOW},
  {LOW, HIGH, LOW, LOW, LOW, LOW, LOW},
  {LOW, LOW, LOW, HIGH, HIGH, HIGH, HIGH},
  {LOW, LOW, LOW, LOW, LOW, LOW, LOW},
  {LOW, LOW, LOW, LOW, HIGH, LOW, LOW}
};

//הגרלת המספר:
void setup() {
  for (int i = 0; i < 7; i++)
  {
    pinMode(segments[i], OUTPUT);
  }
  pinMode(digit1, OUTPUT);
  pinMode(digit2, OUTPUT);
  Serial.begin(9600);
}

void displayDigit(int digit, int activePin) {

  for (int i = 0; i < 7; i++)
  {
    digitalWrite(segments[i], digits[digit][i]);
  }
  digitalWrite(activePin, HIGH);
  digitalWrite(activePin, LOW);
}
int guess[4];
int secret[4];
int num;
int bulls=0;
int hits=0;

void loop()
{
  while(bulls < 4)
  {
       num = rand() % 1000 + 999;
       for(int i =0;i<4;i++)
           secret[i]=num%10
       while (Serial.available() == 0);
           for(int i =0;i<4;i++)
               guess[i]=Serial.read();
    
  }  
    
    
    
    
    displayDigit(1, digit1);
    displayDigit(2, digit2);
}




// פונקציה להשוואת ניחוש למספר סודי ומציאת בולים ופגיעות
void checkGuess(int secret[], int guess[], int *bulls, int *hits) {
    bool usedSecret[4] = {false};
    bool usedGuess[4] = {false};

    // בדיקת בולים (ספרות נכונות במקום הנכון)
    for (int i = 0; i < 4; i++) {
        if (guess[i] == secret[i]) {
            (*bulls)++;
            usedSecret[i] = true;
            usedGuess[i] = true;
        }
    }

    // בדיקת פגיעות (ספרות נכונות במקום שגוי)
    for (int i = 0; i < 4; i++) {
        if (!usedGuess[i]) {
            for (int j = 0; j < 4; j++) {
                if (!usedSecret[j] && guess[i] == secret[j]) {
                    (*hits)++;
                    usedSecret[j] = true;
                    break;
                }
            }
        }
    }
}

// פונקציה ראשית
int main() {
    // לולאת המשחק
    while (bulls < 4) {
        checkGuess(secret, guess, &bulls, &hits);

        if (bulls < 4) {
            printf("Bulls: %d, Hits: %d\n", bulls, hits);
        } else {
            printf("Congratulations! You guessed the number: ");
            for (int i = 0; i < 4; i++) {
                printf("%d", secret[i]);
            }
            printf("\n");
        }
    }

    return 0;
}


