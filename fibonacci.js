function fibs(n){
    let array = [];
    let num;
    for (i = 0; i < n; i++){
        if (i === 0){
            array[0] = 0; 
        } else if (i === 1) {
            array.push(i);
        } else {
            num = array[array.length - 1] + array[array.length - 2]
            array.push(num);
        }
    }
    return array;

}

function fibsRec(n){
    let array = [];

    if (n == 1) return [0];
    if (n == 2) return [0, 1];

    array = fibsRec(n - 1);

    return array.concat(array[n - 2] + array[n - 3]);
}

