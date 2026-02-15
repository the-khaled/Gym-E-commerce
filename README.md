<!--npx tailwindcss -i ./css/main.css -o ./css/output.css --watch  -->

ecommerce-web/
├── html/          # Reusable component templates
├── js/
│   ├── Utilities/ # Helper functions (Theme, Validation, Helpers)
│   ├── config/    # Routes and API configurations
│   ├── api/       # Fetch wrappers and API endpoints
│   ├── services/  # Business logic (Auth, Products, Cart)
│   ├── pages/     # Page-specific initialization logic
│   └── main.js    # Entry point & Global router
├── css/
│   ├── main.css   # Source CSS with Tailwind directives & Animations
│   └── output.css # Minified production CSS (generated)
├── assets/        # Images, fonts, and static media
├── package.json   # Build scripts and dependencies
├── index.html
└── README.md      # You are here!