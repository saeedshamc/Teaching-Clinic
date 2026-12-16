package com.example.template

import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onRoot
import app.cash.paparazzi.DeviceConfig
import app.cash.paparazzi.Paparazzi
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.GraphicsMode

@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
class PatientCardScreenshotTest {

    @get:Rule
    val composeTestRule = createComposeRule()

    private val paparazzi = Paparazzi(
        deviceConfig = DeviceConfig.PIXEL_5
    )

    @Test
    fun patientCard() {
        paparazzi.snapshot {
            composeTestRule.setContent {
                PatientCard(name = "Sara Ahmadi", room = "101")
            }
        }
    }

    @Test
    fun patientCardSmallScreen() {
        paparazzi.snapshot {
            composeTestRule.setContent {
                PatientCard(name = "Ali Rezaei", room = "102")
            }
        }
    }
}
