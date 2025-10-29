# JSON Tree Visualizer

This project is a simple JSON Tree Visualizer built using **React**, **TypeScript**, and **React Flow**.  
It helps to visualize any JSON data in a tree structure where each node represents a key or value.

---

## Features

- Paste or type any JSON data in the text area  
- Validate JSON before visualizing  
- Displays JSON structure as an interactive tree using React Flow  
- Zoom, pan, and drag the nodes easily  
- Search JSON data using JSON path (example: `$.user.name`)  
- Different colors for object, array, and value nodes  
- Switch to dark/light modes 
---

## Tech Stack

- React + TypeScript  
- React Flow  
- Tailwind CSS  

---

## Setup

1. Clone the project  
   ```bash
   git clone https://https://github.com/DeepikaVannala123/json-tree-visualizer.git

2. Install Dependencies 
   npm install

3. Start the app
   npm run dev

4. Open the app in browser
   http://localhost:5173

## Usage

Enter valid JSON in the left text area

Click Visualize JSON

The tree will be generated on the right side

You can search keys or values using JSON path

## Example

## Input JSON

{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "country": "USA"
    },
    "isActive": true
  },
  "orders": [
    {
      "orderId": "A001",
      "product": "Laptop",
      "price": 999.99
    },
    {
      "orderId": "A002",
      "product": "Mouse",
      "price": 29.99
    }
  ],
  "metadata": {
    "version": "1.0",
    "timestamp": "2024-01-15T10:30:00Z"
  }
}

## Search Example 
  $orders[0].product


Author
Deepika 
