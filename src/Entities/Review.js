{
    "name": "Review",
    "type": "object",
    "properties": {
      "reviewer_name": {
        "type": "string",
        "description": "Name of the reviewer (empty if anonymous)"
      },
      "is_anonymous": {
        "type": "boolean",
        "default": false,
        "description": "Whether the review is anonymous"
      },
      "rating": {
        "type": "number",
        "description": "Rating from 1 to 5"
      },
      "comment": {
        "type": "string",
        "description": "Review text"
      },
      "is_approved": {
        "type": "boolean",
        "default": true,
        "description": "Whether the review is approved for display"
      }
    },
    "required": [
      "rating",
      "comment"
    ]
  }