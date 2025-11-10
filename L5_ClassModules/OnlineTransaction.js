import { Transaction } from './Transaction.js';

export class OnlineTransaction extends Transaction {
    constructor(amount, description, isCompleted, isSecure) {
        super(amount, description, isCompleted); 
        this._isSecure = isSecure;
    }

    get isSecure() {
        return this._isSecure;
    }

    set isSecure(value) {
        if (typeof value === "boolean") {
            this._isSecure = value;
        } else {
           console.log("Incorrect value")
            return;
        }
    }

    show() {
        console.log("Online Transaction details:", {
            amount: this._amount,
            description: this._description,
            isCompleted: this._isCompleted,
            isSecure: this._isSecure
        });
    }

    delete() {
        super.delete();
        this._isSecure = false;
        console.log("Online transaction fully deleted");
    }

    copy() {
        return this;
    }

    static clone(instance) {
        return new OnlineTransaction(
            instance._amount,
            instance._description,
            instance._isCompleted,
            instance._isSecure
        );
    }
}