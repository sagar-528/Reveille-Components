# React Component Library

A comprehensive React component library built with TypeScript and Storybook integration.

## 🚀 Features

- **TypeScript Support**: Full type safety with proper interfaces
- **Storybook Integration**: Interactive documentation and component testing
- **Responsive Design**: Mobile-first approach with flexible layouts
- **Modern UI**: Clean, accessible, and customizable components
- **Modular Architecture**: Easy to extend and maintain

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

### Start the development server
```bash
npm start
```

### Start Storybook
```bash
npm run storybook
```

### Build for production
```bash
npm run build
```

### Build Storybook
```bash
npm run build-storybook
```

## 🧩 Components

### Layout Component

A flexible layout component that provides:
- **Header**: Sticky header with navigation
- **Sidebar**: Collapsible sidebar with navigation
- **Main Content**: Flexible content area
- **Footer**: Optional footer section

#### Usage

```tsx
import { Layout } from './components/Layout';

function App() {
  return (
    <Layout
      header={<YourHeader />}
      sidebar={<YourSidebar />}
      footer={<YourFooter />}
      sidebarWidth="250px"
      headerHeight="60px"
    >
      <YourMainContent />
    </Layout>
  );
}
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | - | Main content |
| `header` | ReactNode | - | Header component |
| `sidebar` | ReactNode | - | Sidebar component |
| `footer` | ReactNode | - | Footer component |
| `sidebarWidth` | string | '250px' | Width of sidebar |
| `headerHeight` | string | '60px' | Height of header |
| `footerHeight` | string | '60px' | Height of footer |
| `className` | string | '' | Additional CSS classes |

## 📚 Storybook

View all component variations and documentation at `http://localhost:6006`

## 🎨 Customization

All components are highly customizable through:
- CSS custom properties
- Component props
- CSS classes
- Responsive breakpoints

## 📱 Responsive Design

The library is built with mobile-first approach:
- Breakpoints: 768px, 1024px, 1200px
- Flexible layouts that adapt to screen size
- Touch-friendly interactions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your component with stories
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details
