export class Transaction {
    
    constructor(amount, description, isCompleted) {
        this._amount = amount;
        this._description = description;
        this._isCompleted = isCompleted;
    }

    get amount() {
        return this._amount;
    }

    get description() {
        return this._description;
    }

    get isCompleted() {
        return this._isCompleted;
    }

    set amount(value) {
        if (typeof value === "number" && value >= 0) {
            this._amount = value;
        } else {
            console.log("Incorrect value")
            return;
        }
    }

    set description(value) {
        if (typeof value === "string") {
            this._description = value;
        } else {
            console.log("Incorrect value")
            return;
        }
    }

    set isCompleted(value) {
        if (typeof value === "boolean") {
            this._isCompleted = value;
        } else {
            console.log("Incorrect value")
            return;
        }
    }

    show() {
        console.log("Transaction details:", {
            amount: this._amount,
            description: this._description,
            isCompleted: this._isCompleted
        });
    }

    delete() {
        this._amount = null;
        this._description = "DELETED";
        this._isCompleted = false;
        console.log("Transaction deleted");
    }

    copy() {
        return this;
    }

    _processInternally() {
        this._isCompleted = true;
        console.log("Transaction processed internally");
    }

    complete() {
        this._processInternally();
    }

    static clone(instance) {
        return new Transaction(
            instance._amount,
            instance._description,
            instance._isCompleted
        );
    }
}