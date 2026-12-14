// Every component stylesheet, so a new component shows up without touching a shared file. A module
// of its own, imported after the base styles: an eager glob is hoisted above its importer's imports.
import.meta.glob('../lib/components/*/*.css', { eager: true });
