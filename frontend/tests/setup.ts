import '@testing-library/jest-dom';

// Mock IntersectionObserver
class IntersectionObserverMock {
    root = null;
    rootMargin = "";
    thresholds = [];
    disconnect() { }
    observe() { }
    takeRecords() { return []; }
    unobserve() { }
}

window.IntersectionObserver = IntersectionObserverMock as any;

// Mock ResizeObserver
class ResizeObserverMock {
    disconnect() { }
    observe() { }
    unobserve() { }
}

window.ResizeObserver = ResizeObserverMock as any;
