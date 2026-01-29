{
    "name": "Order",
    "type": "object",
    "properties": {
      "order_id": {
        "type": "string",
        "description": "Unique order identifier"
      },
      "customer_name": {
        "type": "string",
        "description": "Customer's name"
      },
      "customer_email": {
        "type": "string",
        "description": "Customer's email"
      },
      "customer_phone": {
        "type": "string",
        "description": "Customer's phone number"
      },
      "items": {
        "type": "array",
        "description": "Ordered items with quantities",
        "items": {
          "type": "object",
          "properties": {
            "dish_id": {
              "type": "string"
            },
            "dish_name": {
              "type": "string"
            },
            "quantity": {
              "type": "number"
            },
            "price": {
              "type": "number"
            }
          }
        }
      },
      "total_amount": {
        "type": "number",
        "description": "Total order amount"
      },
      "notes": {
        "type": "string",
        "description": "Special requests or notes"
      },
      "status": {
        "type": "string",
        "enum": [
          "received",
          "preparing",
          "almost_ready",
          "ready"
        ],
        "default": "received",
        "description": "Current order status"
      }
    },
    "required": [
      "order_id",
      "customer_name",
      "customer_email",
      "items",
      "total_amount"
    ]
  }