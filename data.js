export const employees = [
  { id: "e1", firstName: "Иван", lastName: "Петров", role: "IT", status: "Активен", hireDate: "2023-01-15T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=1" },
  { id: "e2", firstName: "Анна", lastName: "Смирнова", role: "HR", status: "Активен", hireDate: "2022-11-20T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=2" },
  { id: "e3", firstName: "Олег", lastName: "Кузнецов", role: "Dev", status: "В отпуске", hireDate: "2021-05-10T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=3" },
  { id: "e4", firstName: "Мария", lastName: "Иванова", role: "Бухгалтер", status: "Активен", hireDate: "2020-08-01T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=4" },
  { id: "e5", firstName: "Дмитрий", lastName: "Соколов", role: "Менеджер", status: "Активен", hireDate: "2023-03-12T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=5" },
  { id: "e6", firstName: "Елена", lastName: "Попова", role: "Дизайнер", status: "Активен", hireDate: "2022-06-15T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=6" },
  { id: "e7", firstName: "Алексей", lastName: "Лебедев", role: "IT", status: "Активен", hireDate: "2021-12-01T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=7" },
  { id: "e8", firstName: "Ольга", lastName: "Новикова", role: "HR", status: "Уволен", hireDate: "2019-04-10T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=8" },
  { id: "e9", firstName: "Сергей", lastName: "Морозов", role: "Dev", status: "Активен", hireDate: "2023-07-01T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=9" },
  { id: "e10", firstName: "Татьяна", lastName: "Волкова", role: "Менеджер", status: "Активен", hireDate: "2022-02-20T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=10" },
  { id: "e11", firstName: "Павел", lastName: "Зайцев", role: "IT", status: "Активен", hireDate: "2021-09-15T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=11" },
  { id: "e12", firstName: "Наталья", lastName: "Павлова", role: "Бухгалтер", status: "В отпуске", hireDate: "2020-10-10T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=12" },
  { id: "e13", firstName: "Игорь", lastName: "Семенов", role: "Dev", status: "Активен", hireDate: "2023-05-05T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=13" },
  { id: "e14", firstName: "Виктория", lastName: "Голубева", role: "Дизайнер", status: "Активен", hireDate: "2022-08-25T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=14" },
  { id: "e15", firstName: "Андрей", lastName: "Виноградов", role: "Менеджер", status: "Активен", hireDate: "2021-01-20T00:00:00Z", avatar: "https://i.pravatar.cc/150?u=15" }
];

export const tickets = [
  { id: "T-1", title: "Не работает принтер", priority: "Высокий", status: "Новая", createdAt: "2023-10-25T09:00:00Z", assignee: "e1", sla: "2 часа", desc: "В бухгалтерии не печатает" },
  { id: "T-2", title: "Забыл пароль", priority: "Средний", status: "В работе", createdAt: "2023-10-25T10:30:00Z", assignee: "e7", sla: "24 часа", desc: "Нужен сброс почты" },
  { id: "T-3", title: "Не открывается 1С", priority: "Высокий", status: "Выполнена", createdAt: "2023-10-24T08:15:00Z", assignee: "e1", sla: "2 часа", desc: "Ошибка при запуске" },
  { id: "T-4", title: "Настроить ноутбук", priority: "Низкий", status: "Новая", createdAt: "2023-10-26T14:00:00Z", assignee: "e11", sla: "3 дня", desc: "Для нового сотрудника" },
  { id: "T-5", title: "Пропал интернет", priority: "Высокий", status: "В работе", createdAt: "2023-10-26T09:10:00Z", assignee: "e7", sla: "2 часа", desc: "Весь офис без сети" },
  { id: "T-6", title: "Ошибка в отчете", priority: "Средний", status: "Новая", createdAt: "2023-10-26T11:45:00Z", assignee: "e1", sla: "24 часа", desc: "Excel выдает ошибку" },
  { id: "T-7", title: "Заменить картридж", priority: "Низкий", status: "Выполнена", createdAt: "2023-10-23T16:20:00Z", assignee: "e11", sla: "3 дня", desc: "Закончился тонер" },
  { id: "T-8", title: "Доступ к папке", priority: "Средний", status: "Новая", createdAt: "2023-10-27T09:00:00Z", assignee: "e7", sla: "24 часа", desc: "Нужен доступ к проекту" },
  { id: "T-9", title: "Сбой телефонии", priority: "Высокий", status: "В работе", createdAt: "2023-10-27T10:00:00Z", assignee: "e1", sla: "2 часа", desc: "Не работают звонки" },
  { id: "T-10", title: "Установить Photoshop", priority: "Низкий", status: "Новая", createdAt: "2023-10-27T12:00:00Z", assignee: "e11", sla: "3 дня", desc: "Для дизайнера" },
  { id: "T-11", title: "Не работает мышь", priority: "Средний", status: "Выполнена", createdAt: "2023-10-22T11:30:00Z", assignee: "e7", sla: "24 часа", desc: "Сломалась" },
  { id: "T-12", title: "Зависает ПК", priority: "Высокий", status: "Новая", createdAt: "2023-10-28T08:00:00Z", assignee: "e1", sla: "2 часа", desc: "Постоянные фризы" },
  { id: "T-13", title: "Настроить VPN", priority: "Средний", status: "В работе", createdAt: "2023-10-28T09:30:00Z", assignee: "e7", sla: "24 часа", desc: "Для удаленной работы" },
  { id: "T-14", title: "Восстановить файлы", priority: "Высокий", status: "Новая", createdAt: "2023-10-28T10:15:00Z", assignee: "e11", sla: "2 часа", desc: "Удалили с сервера" },
  { id: "T-15", title: "Купить лицензию", priority: "Низкий", status: "Выполнена", createdAt: "2023-10-21T14:00:00Z", assignee: "e1", sla: "3 дня", desc: "На антивирус" }
];