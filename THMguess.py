import random

secret = random.randint(1,20)
tries = 0
guess = 0

print ("Welcome to the circuis of Bobby the fit! Try to guess the number I'm thinking of between 1 and 20!")

text = input("Take a guess my friend, it costs nothing other than your soul: ")
guess = int(text)


while guess != secret:
    text = input("Take another shot my friend: ")
    guess = int(text)
    
    
    tries = tries + 1

    if guess < 1 or guess > 20:
        print ("My dude, I said between 1 and 20. Try again.")
    elif guess < secret:
        print("Thats too low my dude")
    elif guess > secret:
        print("That's too high my boy")
    else:
        print ("Well well well, we have a new winner here! And in record amount of tries! You got it in ", tries, "Good job")
    









