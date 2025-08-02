function mergeSort(arr){
    let copy = arr.slice();
    if(copy.length === 1){
        return copy;
    } 

    let left = [];
    let right = [];
    [left, right] = splitArray(copy);
    let leftSorted = []
    leftSorted = mergeSort(left);
    let rightSorted = []
    rightSorted = mergeSort(right);
    let arrSorted = merge(leftSorted, rightSorted);

    return arrSorted;
}

function splitArray(arr){
    let copy = arr.slice();
    let length = copy.length;

    let left = copy.slice(0, length/2);
    let right = copy.slice(length/2, length)

    return [left, right];
}

function merge(left, right){

    if (left.length === 1 && right.length === 1){
        if(left[0] === right[0]) return [left, right];
        else{
            let smaller = getSmaller(left[0], right[0]);
            return smaller === left[0] ? [left[0], right[0]] : [right[0], left[0]];
        }
    }

    if(left.length === 0 && right.length > 0){
        return right;
    } else if (right.length === 0 && left.length > 0){
        return left;
    }

    let newArr = [];
    let small = getSmaller(left[0], right[0]);
    newArr.push(small);
    small === left[0] ? left.shift() : right.shift();
    let arrMerged = []
    arrMerged = newArr.concat(merge(left, right));
    return arrMerged;
}

function getSmaller(num1, num2){
    if(num1 < num2){
        return num1;
    } else {
        return num2;
    }
}