import random

text = list(input("Text to noisify :\n"))
characters= list("azertyuiopqsdfghjklmwxcvbn1234567890,?;.:!-")

noisy_text = ""
for i in range(50):
    text[random.randint(0, len(text)-1)] = characters[random.randint(0, len(characters)-1)]
    noisy_text += "<p>" + ''.join(text) + "</p>"
print(noisy_text)
