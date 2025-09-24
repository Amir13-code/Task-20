
//Task-01

function numSpace(params) {
    let text = params.split("")
    console.log(text);

    return text;


}

numSpace("22");



//Task-02

function sumNum(n) {
    n = String(n)
    let totalNum = n.length;
    console.log(totalNum);
    return totalNum;


}

sumNum(43687);


//Task-03

//Task-04

function endNum(n) {
    let count = 0;
    while (n > 1) {
        if (n % 2 === 0) {
            n = n / 2;
        } else {
            n = (n + 1) / 2;
        }
        count++;
    }

    console.log("Emeliyyatlarin sayi: ", count);

}

endNum(23);



//Task-05

function sumDegre(a, b) {
    if (a > 1e9 || b > 1e9) {
        console.log("Xəta: a və b 10⁹-dan böyük ola bilməz!");
        return null;
    }

    let sum = (a * a) + (b * b);
    console.log("Reqemlerin kvadratlari cemi: ", sum);

    return sum;
}

sumDegre(3, 8);


//Task-06

function numCurrency(a) {
    a = String(a);
    let currency = Number(a[0] * Number(a[1]) * Number(a[2]));
    console.log("Reqemlerin hasili: ", currency);
    return currency;

}

numCurrency(365);


//Task-07

function Missions(t1, t2, t3) {
    if (t1 < t2 && t1 < t3) {
        console.log("Mishaya lazim olan minimal vaxt: ", t1);
        return t1;
    } else if (t2 < t1 && t2 < t3) {
        console.log("Mishaya lazim olan minimal vaxt: ", t2);
        return t2;
    } if (t3 < t1 && t3 < t2) {
        console.log("Mishaya lazim olan minimal vaxt: ", t3);
        return t3;
    }

}

Missions(16, 76, 33);