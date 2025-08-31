#define RedLed 0
#define Yellow 1
#define BlueLed 2
#define GreenLed 3
#define OrengLed 4

void setup() {
pinMode(RedLed, OUTPUT);
pinMode(Yellow, OUTPUT);
pinMode(BlueLed, OUTPUT);
pinMode(GreenLed, OUTPUT);
pinMode(OrengLed, OUTPUT);
}

void loop() {
function(RedLed);
function(Yellow);
function(BlueLed);
function(GreenLed);
function(OrengLed);
}
void function(int ColorLed)
{
  digitalWrite(ColorLed, HIGH);
  delay(500);
  digitalWrite(ColorLed, LOW);
}
