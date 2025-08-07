# Todo App

A modern, responsive todo application built with Next.js, React, and Tailwind CSS. This app helps you stay organized and productive with a clean, intuitive interface.

## Features

### Core Functionality
- ✅ **Add Todos**: Create new tasks with text input
- ✅ **Mark Complete**: Toggle completion status with checkboxes
- ✅ **Delete Todos**: Remove tasks with delete buttons
- ✅ **Visual Status**: Clear distinction between completed and pending todos
- ✅ **Input Validation**: Prevents empty todos and shows character limits

### Advanced Features
- 🔍 **Filter Todos**: View all, active, or completed todos
- 📊 **Progress Tracking**: Visual progress bar and statistics
- 🧹 **Bulk Actions**: Clear all completed todos at once
- 📱 **Responsive Design**: Works seamlessly on mobile and desktop
- ♿ **Accessibility**: Full keyboard navigation and screen reader support

### UI/UX Highlights
- 🎨 **Modern Design**: Clean, professional interface
- 🌈 **Smooth Animations**: Subtle transitions and hover effects
- 📏 **Consistent Spacing**: Well-structured layout with proper typography
- 🎯 **Intuitive Controls**: Easy-to-use checkboxes and buttons
- 💡 **User Feedback**: Error messages and validation hints

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **State Management**: React hooks (useState)
- **Build Tool**: Next.js built-in bundler

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Home page
├── components/
│   ├── TodoApp.tsx          # Main application logic
│   ├── TodoForm.tsx         # Add todo form with validation
│   ├── TodoItem.tsx         # Individual todo item
│   ├── TodoList.tsx         # List of todos
│   └── TodoStats.tsx        # Statistics and filters
└── types/
    └── todo.ts              # TypeScript type definitions
```

## Component Architecture

### TodoApp (Main Container)
- Manages global state for todos
- Handles filtering logic
- Coordinates between child components

### TodoForm
- Input validation and error handling
- Character count display
- Accessible form submission

### TodoList & TodoItem
- Renders filtered todos
- Handles individual todo interactions
- Keyboard navigation support

### TodoStats
- Filter buttons with counts
- Progress visualization
- Bulk action controls

## Features in Detail

### Input Validation
- Prevents empty todos
- 200 character limit
- Real-time character counter
- Error message display

### Accessibility
- Full keyboard navigation
- Screen reader friendly
- ARIA labels and roles
- Focus management

### Responsive Design
- Mobile-first approach
- Flexible layouts
- Touch-friendly controls
- Optimized for all screen sizes

### State Management
- Local state with React hooks
- Immutable state updates
- Efficient re-rendering
- No external dependencies

## Customization

### Styling
The app uses Tailwind CSS with custom component classes defined in `globals.css`. You can customize:

- Colors in `tailwind.config.js`
- Component styles in the `@layer components` section
- Global styles in the `@layer base` section

### Adding Features
The modular component structure makes it easy to add new features:

- **Persistence**: Add localStorage or database integration
- **Categories**: Extend the Todo type with categories
- **Due Dates**: Add date fields and sorting
- **Priorities**: Implement priority levels

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized bundle size
- Efficient re-rendering
- Smooth animations
- Fast development server

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Inspired by modern todo applications and productivity tools