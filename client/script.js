// כתובת השרת - שני אותה לכתובת השרת שלך!
const SERVER_URL = 'http://localhost:3000';

// שמירת מידע התלמידה ב-sessionStorage
function saveStudentToSession(student) {
  sessionStorage.setItem('currentStudent', JSON.stringify(student));
}

function getStudentFromSession() {
  const data = sessionStorage.getItem('currentStudent');
  return data ? JSON.parse(data) : null;
}

// דף main.html - כניסה
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form');
  
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const studentId = document.getElementById('user_id').value.trim();
      
      if (studentId.length < 8 || studentId.length > 9) {
        alert('תעודת הזהות חייבת להיות בין 8-9 ספרות');
        return;
      }
      
      try {
        const response = await fetch(`${SERVER_URL}/api/student/${studentId}`);
        const result = await response.json();
        
        if (result.success) {
          saveStudentToSession(result.student);
          window.location.href = 'form.html';
        } else {
          alert(result.message || 'תלמידה לא נמצאה במערכת');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('שגיאה בחיבור לשרת');
      }
    });
  }
});