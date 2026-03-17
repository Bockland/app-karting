export class ErrorHandler {
  static handle(error) {
    if (error.response) {
      return {
        status: error.response.status,
        message: error.response.data?.message || 'Server error',
      };
    }
    if (error.request) {
      return { status: 0, message: 'No response from server' };
    }
    return { status: -1, message: error.message };
  }
}
