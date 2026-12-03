import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 1,
  duration: '3s',
  thresholds: {
    checks: ['rate==1.0'],
    http_req_failed: ['rate==0.0'],
    http_req_duration: ['p(95)<5000'], // Лимит 5 секунд, чтобы не падало из-за скорости GitHub
  },
};

export default function () {
  // Проверяем наш новый файл bmi.html
  const res = http.get('https://ghggtygt4-boop.github.io/000/bmi.html');

  check(res, {
    'статус 200': (r) => r.status === 200,
    'заголовок найден': (r) => r.body.includes('Калькулятор ИМТ'),
    'поле веса найдено': (r) => r.body.includes('id="weight"'),
    'поле роста найдено': (r) => r.body.includes('id="height"'),
    'кнопка найдена': (r) => r.body.includes('Рассчитать ИМТ'),
  });

  sleep(1);
}
