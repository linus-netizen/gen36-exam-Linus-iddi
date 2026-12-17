function grade(score) {
        if (score >= 70) {
            return "A"
        }
} else if (score >= 60) {
    return "B"
} else if (score >= 50) {
    return "C"
} else {
    return "F"
}

function ageGroup(age) {
    if (age < 13) {
        return "child"
    } else if  (age < 20) {
        return "teen"
    } else {
        return "adult"
    }

}

function sign(n) {
    if (n > 0) {
        return "positive";
    } else if (n < 0) {
        return "negative";
    } else {
        return "zero";
    }
}


function discount(total) {

}

function canEnter(age, hasTicket) {

}

export { grade, ageGroup, sign, discount, canEnter };
