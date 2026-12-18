export class TestDataUtils {
  uniqueName(prefix: string): string {
    return `${prefix}-${Date.now()}`;
  }
}
