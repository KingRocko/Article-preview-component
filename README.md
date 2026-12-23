# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). Frontend Mentor challenges help you
improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
- [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

### Screenshot

![](./screenshot.jpg)

### Links

- Solution URL: https://github.com/KingRocko/Article-preview-component
- Live Site URL: https://kingrocko.github.io/Article-preview-component/

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- JavaScript

### What I learned

### What I learned

**Responsive image cropping and positioning**

One of the main things I learned during this challenge was how to control image cropping across different viewport sizes using `object-fit: cover` in combination with `object-position`.

Since the image has different dimensions and aspect ratios depending on the viewport width, simply resizing it wasn't enough. I wanted to have precise control over which part of the original image
remained visible without distorting it.

By combining logical sizing properties with different `object-position` values across media queries, I was able to achieve the desired image composition at each breakpoint without having to create
separate image files.

```css
.article-image {
    object-fit: cover;
    inline-size: 100%;
    block-size: 200px;

    @media (width > 61em) {
        object-position: center;
        block-size: 315px;
        inline-size: 229px;
    }

    @media (width > 72em) {
        object-position: left center;
        block-size: 297px;
        inline-size: 285px;
    }
}
```

This was a useful exercise in understanding the relationship between the dimensions of an image element and the positioning of the actual image within it.

**Displaying and positioning the share bar**

Probably the most interesting challenge was implementing the share functionality. The share bar behaves quite differently depending on the viewport size. On smaller screens, it replaces the author
information within the footer, whereas on larger screens, it appears as a floating element above the share button.

I approached this by using nested wrappers and dynamically changing their dimensions depending on the viewport size and the active state.

The main difficulty was that a relatively positioned element normally retains its original space in the document flow, even when it is visually moved somewhere else. I wanted to display and reposition
the share bar without affecting the surrounding layout.

I achieved this by placing the share bar inside a wrapper whose dimensions are initially set to zero.

```css
.share-bar-wrapper {
    max-inline-size: 0;
    block-size: 0;
}

.share-bar {
    display: none;
    position: relative;
}
```

On smaller screens, the wrapper is allowed to expand when the share functionality is activated. On larger screens, the wrapper retains its zero dimensions, while the share bar itself is displayed and
repositioned.

```css
.active {
    .share-bar {
        display: flex;
    }

    @media (width <= 61em) {
        .share-bar-wrapper {
            max-inline-size: 100%;
            block-size: 100%;
        }
    }

    @media (width > 61em) {
        .share-bar {
            inline-size: max-content;
            right: 100px;
            bottom: 105px;
        }
    }
}
```

This approach helped me gain a better understanding of the relationship between relative positioning, wrapper dimensions, overflow, and the normal document flow.

I'm particularly happy that I was able to use the same HTML structure for both layout variations without duplicating the share bar or its functionality.

Another requirement of this challenge was to implement a hover state for the share button. I deliberately used the same visual styling for both the hover state and the active state, changing the
background color of the button and the color of the share icon. This provides immediate visual feedback when hovering over the button while maintaining a consistent appearance when the share bar is
open.

I also tested the implementation in Chrome, Edge, Safari, and Firefox, and the solution appears to work reliably across all four browsers.

### Continued development

Although this challenge doesn't look particularly complex at first glance, it was actually the most difficult and demanding Frontend Mentor challenge I've completed so far.

Since I already have quite a bit of experience with JavaScript, the JavaScript part wasn't really a challenge for me. The CSS implementation, however, turned out to be considerably more challenging
than I had initially expected.

In particular, displaying an element that is either integrated into the regular layout or visually repositioned outside its wrapper, depending on the viewport width, required quite a bit of
experimentation. It was a valuable but rather time-consuming learning experience. I'd like to continue exploring the relationship between positioning, wrapper dimensions, overflow, and the normal
document flow. I also want to become more confident in implementing responsive interactive components without causing unwanted layout shifts or having to duplicate HTML elements.

Another area I'd like to continue focusing on is responsive image cropping. Although I'm now more comfortable using `object-fit` and `object-position`, I'd like to refine my understanding of how image
dimensions, aspect ratios, and container sizes interact across different viewport widths.

Overall, this challenge made me realize once again that seemingly simple designs can involve surprisingly complex CSS problems. I'd like to become more efficient at identifying and solving these kinds
of problems without having to go through quite as much trial and error.

## Author

- Website - KingRocko
- Frontend Mentor - https://www.frontendmentor.io/profile/KingRocko