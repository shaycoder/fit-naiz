class MobileMenu {
    constructor() {
        this.menuIcon = document.querySelector('.site-header__menu-icon')
        this.menuContent = document.querySelector('.site-header__nav')
        this.menuHeader = document.querySelector('.site-header')
        this.menuElement = document.querySelectorAll('.menu-element')
        this.menuInnerIcon = document.querySelector('.inner-header__menu-icon')
        this.menuInnerContent = document.querySelector('.inner-header__nav')
        this.menuInnerHeader = document.querySelector('.inner-header')

        if(this.menuIcon || this.menuContent || this.menuHeader) {
            this.events()
        }

        if(this.menuInnerIcon || this.menuInnerContent || this.menuInnerHeader) {
            this.eventsInner()
        }
    }

    events() {
        this.menuIcon.addEventListener("click", () => this.toggleTheMenu())
    }

    eventsInner() {
        this.menuInnerIcon.addEventListener("click", () => this.toggleTheInnerMenu())
    }

    toggleTheMenu() {
        this.menuContent.classList.toggle('site-header__nav--is-visible')
        this.menuHeader.classList.toggle('site-header--is-visible')
        this.menuIcon.classList.toggle('site-header__menu-icon--close-x')
    }

    toggleTheInnerMenu() {
        this.menuInnerContent.classList.toggle('inner-header__nav--is-visible')
        this.menuInnerHeader.classList.toggle('inner-header--is-visible')
        this.menuInnerIcon.classList.toggle('inner-header__menu-icon--close-x')
    }
}

export default MobileMenu;