{
    "name": "Dish",
    "type": "object",
    "properties": {
      "name": {
        "type": "string",
        "description": "Name of the dish"
      },
      "description": {
        "type": "string",
        "description": "Description of the dish"
      },
      "price": {
        "type": "number",
        "description": "Price in dollars"
      },
      "category": {
        "type": "string",
        "enum": [
          "starters",
          "main_courses",
          "desserts",
          "drinks"
        ],
        "description": "Category of the dish"
      },
      "image_url": {
        "type": "string",
        "description": "URL of the dish image"
      },
      "is_featured": {
        "type": "boolean",
        "default": false,
        "description": "Whether the dish is featured"
      },
      "is_available": {
        "type": "boolean",
        "default": true,
        "description": "Whether the dish is currently available"
      }
    },
    "required": [
      "name",
      "price",
      "category"
    ]
  }