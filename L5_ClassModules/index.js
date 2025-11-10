import { OnlineTransaction } from './OnlineTransaction.js';

const transactions = [
    new OnlineTransaction(1500, "Оплата за интернет", true, true),
    new OnlineTransaction(2500, "Покупка в интернет-магазине", false, false)
];

console.log("работа класса OnlineTransaction");
transactions.forEach((transaction, index) => {
    console.log("Транзакция ${index + 1}");
    transaction.show();
});