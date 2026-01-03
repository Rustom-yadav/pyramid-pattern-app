# Pyramid Maker App

This is a simple JavaScript application that generates ASCII art pyramids using a specified character.

## Features

- Generate regular pyramids
- Generate inverted pyramids
- Customizable character and number of rows

## Usage

Run the script with Node.js:

```bash
node pyramid.js
```

The script will output several example pyramids.

## Function

The `pyramid(char, rows, inverted)` function takes:
- `char`: The character to use for the pyramid
- `rows`: The number of rows in the pyramid
- `inverted`: Boolean, true for inverted pyramid, false for regular

## Examples

- `pyramid("*", 3, false)` generates a 3-row pyramid
- `pyramid("*", 3, true)` generates a 3-row inverted pyramid