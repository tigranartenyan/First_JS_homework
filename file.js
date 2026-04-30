// 1.Պարզ Հաշվիչ (Counter) - Գրել createCounter ֆունկցիա,
//  որը ներսում ունի count փոփոխական (սկզբնական արժեքը՝ 0): 
// Այն պետք է վերադարձնի մեկ այլ ֆունկցիա, 
// որն ամեն կանչի ժամանակ կավելացնի count-ը 1-ով և կվերադարձնի ընթացիկ արժեքը:

function createCounter() {
    let count = 0; 
    return function() {
        count += 1; 
        return count; 
    };
}

const counter = createCounter();
console.log(counter()); 
console.log(counter()); 
console.log(counter()); 

// 2. Ողջույնների Գեներատոր - Գրել makeGreeter(greeting) ֆունկցիա,
//  որը ստանում է ողջույնի տեքստ (օրինակ՝ "Բարև" կամ "Hello"): 
// Այն պետք է վերադարձնի նոր ֆունկցիա, որը ստանում է անուն (name) 
// և վերադարձնում է ամբողջական նախադասությունը:

function makeGreeter(greeting) {
    return function(name) {
        return `${greeting}, ${name}!`;
    };
}

const greeter = makeGreeter("Hello");
console.log(greeter("Alice")); 
console.log(greeter("Mike"));

// 3. Գաղտնի Բանալի (Data Privacy) - Ստեղծել createVault(secretKey) ֆունկցիա:
//  Այն պետք է վերադարձնի օբյեկտ, որն ունի երկու մեթոդ.
// getSecret() — վերադարձնում է գաղտնի բանալին:
// setSecret(newKey) — թույլ է տալիս փոխել բանալին:
// Կարևոր: secretKey փոփոխականը չպետք է հասանելի լինի օբյեկտից դուրս:

function createVault(secretKey) {
    let secret = secretKey;             
    return {
        getSecret: function() {
            return secret;
        },
        setSecret: function(newKey) {
            secret = newKey;
        }
    };
}

const vault = createVault("mySecret");
console.log(vault.getSecret()); 
vault.setSecret("newSecret");
console.log(vault.getSecret()); 

// 4. Սահմանափակ Կանչեր (Function Limiter) - Գրել limitCalls(fn, n) ֆունկցիա,
//  որը ստանում է որևէ ֆունկցիա և թիվ n: Այն պետք է վերադարձնի fn-ի այնպիսի տարբերակ, 
// որը կարելի է կանչել առավելագույնը n անգամ: 
// n-րդ անգամից հետո կանչելիս այն պետք է պարզապես վերադարձնի "Կանչերի քանակը սպառվեց":

function limitCalls(fn, n) {
    let callCount = 0;
    return function() {
        if (callCount < n) {
            callCount++;
            return fn();
        } else {
            return "The call limit has been exceeded";
        }
    };
}

const limitedFn = limitCalls(() => "Hello world", 3);

console.log(limitedFn());
console.log(limitedFn());
console.log(limitedFn());
console.log(limitedFn());

// 5. Բազմապատկիչներ - Ստեղծել createMultiplier(x) ֆունկցիա, 
// որը վերադարձնում է մեկ այլ ֆունկցիա: 
// Վերադարձված ֆունկցիան պետք է ստանա թիվ և բազմապատկի այն սկզբնական x-ով:

function createMultiplier(x) {
    return function(num) {
        return x * num;
    };
}

const multiplier = createMultiplier(5);
console.log(multiplier(1)); 
console.log(multiplier(5));
console.log(multiplier(20));